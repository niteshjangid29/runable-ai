import WebsiteEditor from "@/components/WebsiteEditor";
import StylePanel from "@/components/StylePanel";
import ExampleComponent from "@/components/Example";

const EditorPage = () => {
  return (
    <div className="flex h-screen bg-gray-50">
      <StylePanel />
      <div className="w-full">
        <WebsiteEditor component={<ExampleComponent/>} />
      </div>
    </div>
  );
}

export default EditorPage;