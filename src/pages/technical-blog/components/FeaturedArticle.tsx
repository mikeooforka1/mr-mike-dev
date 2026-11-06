import type { Article } from '../../../types/content';
import React from 'react';
import BlogCard from './BlogCard';

const FeaturedArticle = ({ article }: { article: Article }) => <BlogCard article={article} featured />;
export default FeaturedArticle;
