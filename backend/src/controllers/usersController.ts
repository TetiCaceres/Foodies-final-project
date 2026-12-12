import type { Request, Response } from 'express';
import prisma from '../config/prisma.js';
import HttpError from '../helpers/HttpError.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../helpers/uploadToCloudinary.js';

export const getCurrentUser = async (req: Request, res: Response) => {
  if (!req.user) {
    throw new HttpError(401, 'Not authorized');
  }

  const user = await prisma.user.findUnique({
    where: { id: req.user.sub },
    select: {
      id: true,
      name: true,
      email: true,
      avatar: true,
      _count: {
        select: {
          recipes: true,
          favorites: true,
          followers: true,
          following: true,
        },
      },
    },
  });
  if (!user) {
    throw new HttpError(404, 'User not found');
  }

  res.status(200).json({
    id: user.id,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    recipesCount: user._count.recipes,
    favoritesCount: user._count.favorites,
    followersCount: user._count.followers,
    followingCount: user._count.following,
  });
};

export const updateAvatar = async (req: Request, res: Response) => {
  if (!req.user) {
    throw new HttpError(401, 'Not authorized');
  }
  if (!req.file) {
    throw new HttpError(400, 'Avatar file is required');
  }
  const id = req.user.sub;
  const currentUser = await prisma.user.findUnique({
    where: { id },
    select: { avatar: true },
  });
  if (!currentUser) {
    throw new HttpError(404, 'User not found');
  }

  const newAvatar = await uploadToCloudinary(req.file.path, id);

  const updatedUser = await prisma.user.update({
    where: { id },
    data: { avatar: newAvatar },
    select: { avatar: true },
  });

  if (currentUser.avatar || currentUser.avatar !== newAvatar) {
    await deleteFromCloudinary(currentUser.avatar);
  }

  res.status(200).json({ avatar: updatedUser.avatar });
};
