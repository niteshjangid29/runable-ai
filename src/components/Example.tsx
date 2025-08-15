const ExampleComponent = () => {
    return (
        <div className="p-8 bg-white rounded-lg shadow-md w-full mx-auto">
            <h1 className="text-4xl font-bold text-gray-800 mb-4 bg-white">
                This is an Editable Heading
            </h1>
            <p className="text-lg text-red-600 bg-red-100">
                You can click on me to change my style. Try changing my color, size, or
                even the text itself!
            </p>
        </div>
    );
};

export default ExampleComponent;