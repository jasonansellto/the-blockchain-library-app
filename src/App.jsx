import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import ProtectedRoute from '@/components/ProtectedRoute';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';
import Layout from '@/components/layout/Layout';
import Home from '@/pages/Home';
import Accessibility from '@/pages/Accessibility';
import Library from '@/pages/Library';
import Glossary from '@/pages/Glossary';
import Books from '@/pages/Books';
import Research from '@/pages/Research';
import Learn from '@/pages/Learn';
import ArticleDetail from '@/pages/ArticleDetail';
import GlossaryDetail from '@/pages/GlossaryDetail';
import BookDetail from '@/pages/BookDetail';
import ResearchDetail from '@/pages/ResearchDetail';
import LearningPathDetail from '@/pages/LearningPathDetail';
import SearchPage from '@/pages/SearchPage';
import About from '@/pages/About';
import KnowledgePlatform from '@/pages/KnowledgePlatform';
import KnowledgeEngine from '@/pages/KnowledgeEngine';
import Contact from '@/pages/Contact';
import Resources from '@/pages/Resources';
import ResourcesHub from '@/pages/ResourcesHub';
import UnitConverter from '@/pages/tools/UnitConverter';
import HashGenerator from '@/pages/tools/HashGenerator';
import AddressValidator from '@/pages/tools/AddressValidator';
import OpenAccessLibrary from '@/pages/OpenAccessLibrary';
import OpenAccessResourceDetail from '@/pages/OpenAccessResourceDetail';
import BlockchainDirectory from '@/pages/BlockchainDirectory';
import BlockchainResourceDetail from '@/pages/BlockchainResourceDetail';
import DeveloperHub from '@/pages/DeveloperHub';
import CodeSnippets from '@/pages/CodeSnippets';
import CodeSnippetDetail from '@/pages/CodeSnippetDetail';
import RpcDirectory from '@/pages/RpcDirectory';
import SdkReference from '@/pages/SdkReference';
import ApiDocs from '@/pages/ApiDocs';
import News from '@/pages/News';
import Authors from '@/pages/Authors';
import AuthorDetail from '@/pages/AuthorDetail';
import Dashboard from '@/pages/Dashboard';
import NewsletterArchive from '@/pages/Newsletter';
import NewsletterDetail from '@/pages/NewsletterDetail';
import AIAssistant from '@/pages/AIAssistant';
import History from '@/pages/History';
import AdminLearningPaths from '@/pages/AdminLearningPaths';
import AdminSeoDashboard from '@/pages/AdminSeoDashboard';
import RoleRoute from '@/components/admin/RoleRoute';
import ServeRaw from '@/pages/ServeRaw';
import TopicHub from '@/pages/TopicHub';
import TagBrowse from '@/pages/TagBrowse';
import AdminRevisions from '@/pages/AdminRevisions';
import AdminContent from '@/pages/AdminContent';
import AdminExport from '@/pages/AdminExport';
import Explore from '@/pages/Explore';
import CoverageIntelligence from '@/pages/admin/CoverageIntelligence';
import ContributeKnowledgeGaps from '@/pages/ContributeKnowledgeGaps';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import Terms from '@/pages/Terms';
import CookiePolicy from '@/pages/CookiePolicy';
import Disclaimer from '@/pages/Disclaimer';
// Add page imports here

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <Routes>
      <Route path="/sitemap.xml" element={<ServeRaw mode="sitemap-index" />} />
      <Route path="/sitemaps/:type.xml" element={<ServeRaw mode="sitemap-type" />} />
      <Route path="/robots.txt" element={<ServeRaw mode="robots" />} />
      <Route path="/llms.txt" element={<ServeRaw mode="llms" />} />
      <Route path="/llms-full.txt" element={<ServeRaw mode="llms-full" />} />
      <Route path="/ai.txt" element={<ServeRaw mode="aitxt" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/accessibility" element={<Accessibility />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/learn/:slug" element={<LearningPathDetail />} />
        <Route path="/library" element={<Library />} />
        <Route path="/topics/:slug" element={<TopicHub />} />
        <Route path="/tags/:tag" element={<TagBrowse />} />
        <Route path="/article/:slug" element={<ArticleDetail />} />
        <Route path="/glossary" element={<Glossary />} />
        <Route path="/glossary/:slug" element={<GlossaryDetail />} />
        <Route path="/books" element={<Books />} />
        <Route path="/books/:slug" element={<BookDetail />} />
        <Route path="/research" element={<Research />} />
        <Route path="/research/:slug" element={<ResearchDetail />} />
        <Route path="/authors" element={<Authors />} />
        <Route path="/authors/:slug" element={<AuthorDetail />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/resources" element={<ResourcesHub />} />
        <Route path="/tools" element={<Resources type="tools" />} />
        <Route path="/tools/unit-converter" element={<UnitConverter />} />
        <Route path="/tools/hash-generator" element={<HashGenerator />} />
        <Route path="/tools/address-validator" element={<AddressValidator />} />
        <Route path="/resources/open-access" element={<OpenAccessLibrary />} />
        <Route path="/resources/open-access/:slug" element={<OpenAccessResourceDetail />} />
        <Route path="/resources/blockchain" element={<BlockchainDirectory />} />
        <Route path="/resources/blockchain/:slug" element={<BlockchainResourceDetail />} />
        <Route path="/developers" element={<DeveloperHub />} />
        <Route path="/developers/snippets" element={<CodeSnippets />} />
        <Route path="/developers/snippets/:slug" element={<CodeSnippetDetail />} />
        <Route path="/developers/rpc" element={<RpcDirectory />} />
        <Route path="/developers/sdks" element={<SdkReference />} />
        <Route path="/developers/api" element={<ApiDocs />} />
        <Route path="/news" element={<News />} />
        <Route path="/about" element={<About />} />
        <Route path="/knowledge-platform" element={<KnowledgePlatform />} />
        <Route path="/knowledge-engine" element={<KnowledgeEngine />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/cookies" element={<CookiePolicy />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
        <Route path="/ai-assistant" element={<AIAssistant />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/explore/:urlType/:slug" element={<Explore />} />
        <Route path="/newsletter" element={<NewsletterArchive />} />
        <Route path="/newsletter/:slug" element={<NewsletterDetail />} />
        <Route path="/contribute/knowledge-gaps" element={<ContributeKnowledgeGaps />} />
        <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />} />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/history" element={<History />} />
          <Route element={<RoleRoute roles={['editor', 'admin']} />}>
            <Route path="/admin/learning-paths" element={<AdminLearningPaths />} />
            <Route path="/admin/seo" element={<AdminSeoDashboard />} />
            <Route path="/admin/revisions" element={<AdminRevisions />} />
            <Route path="/admin/content" element={<AdminContent />} />
            <Route path="/admin/export" element={<AdminExport />} />
            <Route path="/admin/coverage" element={<CoverageIntelligence />} />
          </Route>
        </Route>
        <Route path="*" element={<PageNotFound />} />
      </Route>
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App