import { createClient } from "contentful";
import { useEffect, useState } from "react";

const client = createClient({
  space: "3u7k44io92bv",
  environment: "master",
  accessToken: import.meta.env.VITE_API_KEY,
});

const useFetchProjects = () => {
  const [isLoading, setisLoading] = useState(true);
  const [projects, setProjects] = useState([]);
  const getData = async () => {
    try {
      const response = await client.getEntries({ content_type: "projects" });
      const data = response.items.map((item) => {
        const { image, title, url } = item.fields;
        const id = item.sys.id;
        const img = image?.fields?.file?.url;
        return { id, title, url, img };
      });
      setisLoading(false);
      setProjects(data);
    } catch (error) {
      alert(error);
      setisLoading(false);
    }
  };

  useEffect(()=>{
    getData()
  },[])
  return {isLoading, projects}
};
export default useFetchProjects