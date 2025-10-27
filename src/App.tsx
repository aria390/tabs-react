import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="flex flex-col h-full gap-10 justify-center items-center ">
      <div className="text-center flex flex-col gap-4">
        <h1 className="text-5xl font-bold">About</h1>
        <p className="text-xl text-[#617d98]">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum,
          aperiam!
        </p>
      </div>
      <div className="grid grid-cols-1 w-[60%] md:grid-cols-2 gap-12">
        <img
          className="h-80 w-full rounded-[8px]"
          src="./src/image-tabsProject.jpeg"
          alt=""
        />
        <div className="flex flex-col gap-6 bg-white rounded-[8px]">
          <div className="flex justify-around items-center w-full">
            <button className="rounded-tl-[8px] text-2xl hover:text-[#49a6e9] hover:bg-[#ebf7ff] focus:bg-white bg-[#dae2ec] w-full text-center cursor-pointer p-3 duration-500">
              history
            </button>
            <button className="text-2xl hover:text-[#49a6e9] hover:bg-[#ebf7ff] focus:bg-white bg-[#dae2ec] w-full text-center cursor-pointer p-3 duration-500">
              vision
            </button>
            <button className="rounded-tr-[8px] text-2xl hover:text-[#49a6e9] hover:bg-[#ebf7ff] focus:bg-white bg-[#dae2ec] w-full text-center cursor-pointer p-3 duration-500">
              goals
            </button>
          </div>
          <div className="flex flex-col gap-3 px-4">
            <h3 className="text-xl font-semibold">h</h3>
            <p className="text-[#617d98]">p</p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
