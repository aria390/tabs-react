import { useState } from "react";

function App() {
  const [active, setActive] = useState<"history" | "vision" | "goal">(
    "history"
  );

  const tabs = {
    history: {
      title: "History",
      text: "I'm baby wolf pickled schlitz try-hard normcore marfa man bun mumblecore vice pop-up XOXO lomo kombucha glossier bicycle rights. Umami kinfolk salvia jean shorts offal venmo. Knausgaard tilde try-hard, woke fixie banjo man bun. Small batch tumeric mustache tbh wayfarers 8-bit shaman chartreuse tacos. Viral direct trade hoodie ugh chambray, craft beer pork belly flannel tacos single-origin coffee art party migas plaid pop-up.",
    },
    vision: {
      title: "Vision",
      text: "Man bun PBR&B keytar copper mug prism, hell of helvetica. Synth crucifix offal deep v hella biodiesel. Church-key listicle polaroid put a bird on it chillwave palo santo enamel pin, tattooed meggings franzen la croix cray. Retro yr aesthetic four loko tbh helvetica air plant, neutra palo santo tofu mumblecore. Hoodie bushwick pour-over jean shorts chartreuse shabby chic. Roof party hammock master cleanse pop-up truffaut, bicycle rights skateboard affogato readymade sustainable deep v live-edge schlitz narwhal.",
    },
    goal: {
      title: "Goal",
      text: "Chambray authentic truffaut, kickstarter brunch taxidermy vape heirloom four dollar toast raclette shoreditch church-key. Poutine etsy tote bag, cred fingerstache leggings cornhole everyday carry blog gastropub. Brunch biodiesel sartorial mlkshk swag, mixtape hashtag marfa readymade direct trade man braid cold-pressed roof party. Small batch adaptogen coloring book heirloom. Letterpress food truck hammock literally hell of wolf beard adaptogen everyday carry. Dreamcatcher pitchfork yuccie, banh mi salvia venmo photo booth quinoa chicharrones.",
    },
  };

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
            <button
              onClick={() => {
                setActive("history");
              }}
              className="rounded-tl-[8px] text-2xl hover:text-[#49a6e9] hover:bg-[#ebf7ff] focus:bg-white bg-[#dae2ec] w-full text-center cursor-pointer p-3 duration-500"
            >
              history
            </button>
            <button
              onClick={() => {
                setActive("vision");
              }}
              className="text-2xl hover:text-[#49a6e9] hover:bg-[#ebf7ff] focus:bg-white bg-[#dae2ec] w-full text-center cursor-pointer p-3 duration-500"
            >
              vision
            </button>
            <button
              onClick={() => {
                setActive("goal");
              }}
              className="rounded-tr-[8px] text-2xl hover:text-[#49a6e9] hover:bg-[#ebf7ff] focus:bg-white bg-[#dae2ec] w-full text-center cursor-pointer p-3 duration-500"
            >
              goals
            </button>
          </div>
          <div className="flex flex-col gap-3 px-4">
            <h3 className="text-xl font-semibold">{tabs[active].title}</h3>
            <p className="text-[#617d98]">{tabs[active].text}</p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
