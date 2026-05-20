import { Switch, Route, Router as WouterRouter } from "wouter";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Articles from "./pages/Articles";
import ArticleDetail from "./pages/ArticleDetail";
import Audio from "./pages/Audio";
import News from "./pages/News";
import Lessons from "./pages/Lessons";

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p style={{ color: "#C9A227", fontSize: 64, fontWeight: 800 }}>٤٠٤</p>
        <p style={{ color: "#C8B99A", fontSize: 18, marginTop: 8 }}>الصفحة غير موجودة</p>
      </div>
    </div>
  );
}

function Router() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0C0C1A" }}>
      <Navbar />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/articles" component={Articles} />
        <Route path="/articles/:id">
          {(params) => <ArticleDetail params={params as { id: string }} />}
        </Route>
        <Route path="/audio" component={Audio} />
        <Route path="/news" component={News} />
        <Route path="/lessons" component={Lessons} />
        <Route component={NotFound} />
      </Switch>
      <div className="h-8" />
    </div>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Router />
    </WouterRouter>
  );
}

export default App;
