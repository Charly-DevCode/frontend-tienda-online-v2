import { lazy } from 'react';
import { createBrowserRouter, Navigate } from 'react-router';

import { ShopLayout } from '@/features/shop/layout/ShopLayout';
const AuthLayout = lazy(
  () => import('@/features/auth/layout/AuthLayout')
);
const ClientLayout = lazy(
  () => import('@/features/user/layout/ClientLayout')
);
const AdminLayout = lazy(
  () => import('@/features/admin/layout/AdminLayout')
);

import { 
  AdminRoutes, 
  ClientRoutes 
} from '@/features/routes/ProtectedRoute';
// public
import { HomePage } from '@/features/shop/home/pages/HomePage';
import { ArticleDetailPage } from '@/features/shop/detail/pages/ArticleDetailPage';
import { CartPage } from '@/features/shop/cart/pages/CartPage';
// auth
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { RegisterPage } from '@/features/auth/pages/RegisterPage';
// user (client account)
import { AccountPage } from '@/features/user/account/pages/AccountPage';
import { PaymentPage } from '@/features/user/checkout/pages/PaymentPage';
import { ShoppingPage } from '@/features/user/shopping/pages/ShoppingPage';
// admin
import { DashboardPage } from '@/features/admin/dashboard/pages/DashboardPage';
import { 
  AdminArticlesPage 
} from '@/features/admin/articles/pages/AdminArticlesPage';
import { 
  AdminArticlePage 
} from '@/features/admin/articles/pages/AdminArticlePage';
import { 
  AdminInvoicesPage 
} from '@/features/admin/invoices/pages/AdminInvoicesPage';
import { 
  AdminInvoicePage 
} from '@/features/admin/invoices/pages/AdminInvoicePage';
import { 
  AdminCategoriesPage 
} from '@/features/admin/categories/pages/AdminCategoriesPage';
import { 
  AdminCategoryPage 
} from '@/features/admin/categories/pages/AdminCategoryPage';
import { 
  AdminBrandsPage 
} from '@/features/admin/brands/pages/AdminBrandsPage';
import { 
  AdminBrandPage 
} from '@/features/admin/brands/pages/AdminBrandPage';
import { 
  AdminUsersPage 
} from '@/features/admin/users/pages/AdminUsersPage';
import { 
  AdminUserPage 
} from '@/features/admin/users/pages/AdminUserPage';


export const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <ShopLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },

      {
        path: 'articles/:idSlug',
        element: <ArticleDetailPage />
      },

      {
        path: 'cart',
        element: <CartPage />
      }
    ]
  },

  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <Navigate to='/auth/login' replace />,
      },

      {
        path: 'login',
        element: <LoginPage />
      },

      {
        path: 'register',
        element: <RegisterPage />
      },
    ]
  },

  {
    path: '/account',
    element: (
      <ClientRoutes>
        <ClientLayout />
      </ClientRoutes>
    ),
    children: [
      {
        index: true,
        element: <AccountPage />,
      },

      {
        path: 'payment',
        element: <PaymentPage />
      },

      {
        path: 'shopping',
        element: <ShoppingPage />
      }
    ]
  },

  {
    path: '/admin',
    element: (
      <AdminRoutes>
        <AdminLayout />
      </AdminRoutes>
    ),
    children: [
      {
        index: true,        
        element: <DashboardPage />
      },

      {
        path: 'articles',
        element: <AdminArticlesPage />
      },

      {
        path: 'articles/:id',
        element: <AdminArticlePage />,
      },

      {
        path: 'invoices',
        element: <AdminInvoicesPage />
      },

      {
        path: 'invoices/:id',
        element: <AdminInvoicePage />,
      },

      {
        path: 'categories',
        element: <AdminCategoriesPage />
      },

      {
        path: 'categories/:id',
        element: <AdminCategoryPage />,
      },

      {
        path: 'brands',
        element: <AdminBrandsPage />
      },

      {
        path: 'brands/:id',
        element: <AdminBrandPage />,
      },

      {
        path: 'users',
        element: <AdminUsersPage />
      },

      {
        path: 'users/:id',
        element: <AdminUserPage />,
      },
    ]
  },

  {
    path: '*',
    element: <Navigate to='/' replace />,
  },
]);