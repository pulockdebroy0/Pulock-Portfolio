export interface PortfolioItem {
  id: string
  title: string
  description: string
  imageUrl?: string | null
  projectUrl?: string | null
  technologies?: string | null
  orderIndex?: number
  createdAt?: Date | string
  updatedAt?: Date | string
}

export interface Publication {
  id: string
  title: string
  description: string
  imageUrl?: string | null
  publicationUrl?: string | null
  publicationDate?: Date | string | null
  orderIndex?: number
  createdAt?: Date | string
  updatedAt?: Date | string
}

export interface Message {
  id: string
  name: string
  email: string
  message: string
  read: boolean
  createdAt: Date
}

export interface Media {
  id: string
  title: string
  description?: string | null
  imageUrl: string
  altText?: string | null
  slug: string
  featured: boolean
  createdAt?: Date | string
  updatedAt?: Date | string
}

export interface AdminUser {
  id: string
  email: string
  passwordHash: string
  createdAt: Date
  updatedAt: Date
}
