import WebsiteEditor from "@/components/WebsiteEditor";
import StylePanel from "@/components/StylePanel";
import ExampleComponent from "@/components/Example";

const EditorPage = () => {
  return (
    <div className="flex h-screen bg-red-200">
      <StylePanel />
      <div className="p-4 w-full">
        <WebsiteEditor component={<ExampleComponent/>} />
      </div>
    </div>
  );
}

export default EditorPage;