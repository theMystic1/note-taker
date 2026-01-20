const Loading = () => {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-4">
      <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-16 w-16"></div>
      <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
        {" "}
        Loading...
      </p>
    </div>
  );
};

export default Loading;
