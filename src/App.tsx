import VideoCard from "./components/VideoCard";
import Layout from "./Layout";

function App() {
  return (
    <>
      <Layout>
        {Array.from({ length: 6 }).map((_, index) => (
          <VideoCard key={index} />
        ))}
      </Layout>
    </>
  );
}

export default App;
