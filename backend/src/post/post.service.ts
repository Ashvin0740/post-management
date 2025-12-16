import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from './entities/post.entity';
import { PostLike } from './entities/post-like.entity';
import { CreatePostDto } from './dto/create-post.dto';

@Injectable()
export class PostService {
  constructor(
    @InjectRepository(Post)
    private postRepository: Repository<Post>,
    @InjectRepository(PostLike)
    private postLikeRepository: Repository<PostLike>
  ) {}

  async create(createPostDto: CreatePostDto, userId: number): Promise<Post> {
    const post = this.postRepository.create({
      ...createPostDto,
      authorId: userId,
    });
    return this.postRepository.save(post);
  }

  async findAll() {
    const posts = await this.postRepository.find({
      relations: ['author', 'likes', 'likes.user'],
      order: { createdAt: 'DESC' },
    });

    return posts.map((post) => this.formatPostResponse(post));
  }

  async likePost(postId: number, userId: number) {
    const post = await this.postRepository.findOne({ where: { id: postId } });
    if (!post) {
      throw new NotFoundException(`Post with ID ${postId} not found`);
    }

    const existingLike = await this.postLikeRepository.findOne({
      where: { postId, userId },
    });

    if (existingLike) {
      throw new UnauthorizedException('Post already liked');
    }

    const like = this.postLikeRepository.create({ postId, userId });
    await this.postLikeRepository.save(like);

    return this.findOne(postId);
  }

  async unlikePost(postId: number, userId: number) {
    const post = await this.postRepository.findOne({ where: { id: postId } });
    if (!post) {
      throw new NotFoundException(`Post with ID ${postId} not found`);
    }

    const like = await this.postLikeRepository.findOne({
      where: { postId, userId },
    });

    if (!like) {
      throw new NotFoundException('Like not found');
    }

    await this.postLikeRepository.remove(like);

    return this.findOne(postId);
  }

  async findOne(id: number) {
    const post = await this.postRepository.findOne({
      where: { id },
      relations: ['author', 'likes', 'likes.user'],
    });

    if (!post) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    return this.formatPostResponse(post);
  }

  private formatPostResponse(post: Post) {
    const likes = post.likes || [];
    const sortedLikes = likes
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, 5);

    return {
      id: post.id,
      Title: post.title,
      Description: post.description,
      Image: post.image,
      Likes: {
        TotalLikes: likes.length,
        RecentLikedBy: sortedLikes.map((like) => ({
          Id: like.user.id,
          Name: like.user.name,
        })),
      },
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
    };
  }
}
