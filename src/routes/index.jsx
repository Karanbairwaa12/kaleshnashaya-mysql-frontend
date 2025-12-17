// src/routes/index.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import ProtectedRoute from "../components/ProtectedRoutes";
import PublicRoute from "../components/PublicRoutes";

// Lazy load pages for better performance
import Login from "../pages/auth/login";
import CallBackVerify from "../pages/auth/callback-verify";
import Dashboard from "../pages/dashboard";
import AnalyticsPage from "../pages/analytics";
import ProjectsPage from "../pages/project";
import { MainLayout } from "../components/ui/layout/MainLayout";

const AppRouter = () => {
	const routesConfig = [
		// Public routes (no layout, no auth required)
		{
			path: "/login",
			component: Login,
			isPublic: true,
			useLayout: false,
		},
		{
			path: "/auth/callback",
			component: CallBackVerify,
			isPublic: true,
			useLayout: false,
			skipPublicRoute: true,
		},

		// Protected routes (with layout, auth required)
		{
			path: "/dashboard",
			component: Dashboard,
			isPublic: false,
			useLayout: true,
		},
		{
			path: "/analytics",
			component: AnalyticsPage,
			isPublic: false,
			useLayout: true,
		},
		{
			path: "/projects",
			component: ProjectsPage,
			isPublic: false,
			useLayout: true,
		},
		// {
		// 	path: "/team",
		// 	component: Team,
		// 	isPublic: false,
		// 	useLayout: true,
		// },
		// {
		// 	path: "/settings",
		// 	component: Settings,
		// 	isPublic: false,
		// 	useLayout: true,
		// },

		// Add more routes here...
		// Just follow the same pattern!
	];
	const { isAuthenticated } = useSelector((state) => state.auth);
  const renderRoutes = (route) => {
    const {path, component:Component, isPublic, useLayout, skipPublicRoute} = route
    const wrapWithLayout = (element) => {
      return useLayout ? <MainLayout>{element}</MainLayout> : element
    }

    const wrapWithAuth = (element) => {
      if(!isPublic) return <ProtectedRoute>{element}</ProtectedRoute>
      if(skipPublicRoute) return element
      return <PublicRoute>{element}</PublicRoute>
    }

    const element = wrapWithAuth(wrapWithLayout(<Component/>))
    return <Route key={path} path={path} element={element}/>
  }
	return (
    <Routes>
      {routesConfig.map(renderRoutes)}
      <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace/>}/>
      <Route path="*" element={<Navigate to="/" replace/>}/>
    </Routes>
		// <Routes>
		// 	{/* Public Routes - redirect to dashboard if already authenticated */}
		// 	<Route
		// 		path="/login"
		// 		element={
		// 			<PublicRoute>
		// 				<Login />
		// 			</PublicRoute>
		// 		}
		// 	/>

		// 	{/* OAuth Callback - always accessible during auth flow */}
		// 	<Route path="/auth/callback" element={<CallBackVerify />} />

		// 	{/* Protected Routes - require authentication */}
		// 	<Route
		// 		path="/dashboard"
		// 		element={
		// 			<ProtectedRoute>
		// 				<Dashboard />
		// 			</ProtectedRoute>
		// 		}
		// 	/>

		// 	{/* Root redirect based on auth status */}
		// 	<Route
		// 		path="/"
		// 		element={
		// 			<Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />
		// 		}
		// 	/>

		// 	{/* 404 - redirect to appropriate page */}
		// 	<Route path="*" element={<Navigate to="/" replace />} />
		// </Routes>
	);
};

export default AppRouter;
