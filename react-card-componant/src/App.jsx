import "./App.css";
import CardComponant from "./CardComponant";

function App() {
  return (
    <>
      <CardComponant
        name="Pavle Kraljic"
        info="Professional basketball player, loves to code"
        imgUrl="https://kls.rs/wp-content/uploads/2025/10/KK-Sloga-2025-igrac-br-15-400x400.jpg"
      />

      <CardComponant
        name="Sponge Bob"
        info="Loves to make burgers and catch jelly fish"
        imgUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk04069JrHgxHLXqkhVI5DnlI9VM8Xt0Hg5Q&s"
      />

      <CardComponant
        name="Lebron James"
        info="Loves Basketball and tacos"
        imgUrl="https://i.pinimg.com/736x/73/30/3a/73303a5f2ddd0a49f4fc8f7e2e6d51ef.jpg"
      />
      <CardComponant
        name="Patrick Star"
        info="Loves watching tv and eating burgers"
        imgUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0zfIxfpUGDahS4Ikh6JZzpw4FGhBw_N0m5A&s"
      />
    </>
  );
}

export default App;
