import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import ProtectedRoute from '../components/common/ProtectedRoute.jsx';

import LoginPage from '../features/auth/pages/LoginPage.jsx';
import RecuperarContrasenaPage from '../features/auth/pages/RecuperarContrasenaPage.jsx';
import CambiarContrasenaPage from '../features/auth/pages/CambiarContrasenaPage.jsx';
import DashboardPage from '../features/reportes/pages/DashboardPage.jsx';
import SociosPage from '../features/socios/pages/SociosPage.jsx';
import SocioDetallePage from '../features/socios/pages/SocioDetallePage.jsx';
import SocioCuentasPage from '../features/socios/pages/SocioCuentasPage.jsx';
import PrestamosPage from '../features/prestamos/pages/PrestamosPage.jsx';
import PrestamoDetallePage from '../features/prestamos/pages/PrestamoDetallePage.jsx';
import CuotasPagosPage from '../features/cuotas-pagos/pages/CuotasPagosPage.jsx';
import UsuariosRolesPage from '../features/usuarios-roles/pages/UsuariosRolesPage.jsx';
import AuditoriaPage from '../features/auditoria/pages/AuditoriaPage.jsx';
import AdminTicketsPage from '../features/admin/AdminTicketsPage.jsx';
import ConfiguracionPage from '../features/configuracion/pages/ConfiguracionPage.jsx';

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/recuperar-contraseña" element={<RecuperarContrasenaPage />} />

        <Route element={<ProtectedRoute allowPasswordChange />}>
          <Route path="/cambiar-contrasena" element={<CambiarContrasenaPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/" element={<DashboardPage modo="panel" />} />
            <Route path="/socios" element={<SociosPage />} />
            <Route path="/socios/:id" element={<SocioDetallePage />} />
            <Route path="/socios/:id/cuentas" element={<SocioCuentasPage />} />
            <Route path="/prestamos" element={<PrestamosPage />} />
            <Route path="/prestamos/:id" element={<PrestamoDetallePage />} />
            <Route path="/pagos" element={<CuotasPagosPage />} />
            <Route path="/reportes" element={<DashboardPage modo="reportes" />} />

            <Route element={<ProtectedRoute roles={['administrador']} />}>
              <Route path="/usuarios" element={<UsuariosRolesPage />} />
            </Route>

            <Route element={<ProtectedRoute roles={['administrador', 'auditor']} />}>
              <Route path="/auditoria" element={<AuditoriaPage />} />
            </Route>

            <Route element={<ProtectedRoute roles={['administrador']} />}>
              <Route path="/tickets" element={<AdminTicketsPage />} />
            </Route>

            <Route element={<ProtectedRoute roles={['administrador', 'gerente']} />}>
              <Route path="/configuracion" element={<ConfiguracionPage />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
