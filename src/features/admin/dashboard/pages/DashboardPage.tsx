import { Navigate } from 'react-router';

import { 
  ManagerDashboard 
} from '@/features/admin/dashboard/components/ManagerDashboard';
import { 
  EcommerceDashboard 
} from '@/features/admin/dashboard/components/EcommerceDashboard';
import { 
  SupportDashboard 
} from '@/features/admin/dashboard/components/SupportDashboard';

import { useUserRole } from '@/features/hooks/useUserRole';


export const DashboardPage = () => {  
  const role = useUserRole();

  switch (role) {
    case 'manager':
      return <ManagerDashboard />;
    case 'ecommerce_assistant':
      return <EcommerceDashboard />;
    case 'it_support_specialist':
      return <SupportDashboard />;
    default:
      return <Navigate to='/' replace />;;
  }
}