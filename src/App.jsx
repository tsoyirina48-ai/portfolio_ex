
import './App.css'
import { useState } from "react";
import Header from "./components/Header";
import Nav from "./components/Nav";
import Figure from "./components/Figure";
import img1 from "./assets/portfolio_dist/images/img-1.jpg";
import img2 from "./assets/portfolio_dist/images/img-2.jpg";
import img3 from "./assets/portfolio_dist/images/img-3.jpg";
import img4 from "./assets/portfolio_dist/images/img-4.jpg";


const works = [
  {
    id: 1,
    title: "work1",
    url: img1,
    desc: "Work 1 description",
  },
  {
    id: 2,
    title: "work2",
    url: img2,
    desc: "Work 2 description",
  },
  {
    id: 3,
    title: "work3",
    url: img3,
    desc: "Work 3 description",
  },
  {
    id: 4,
    title: "work4",
    url: img4,
    desc: "Work 4 description",
  },
]

function App() {
const [id, setId] = useState(0);
const work = works.find((item) => item.id === id);

  return (
    <>
    <Header />
    <Nav 
    data={works}
    id={id}
    onChangeMode={(id) => setId(id)}
    />
    {work && (
    <Figure data={work}
      />
      )}
      <div>
        <button type="button"
        onClick={() => setId(id > 1 ? id - 1 : works.length)}>
          이전
        </button>
        <button type="button" 
        onClick={() => setId(id < works.length ? id + 1 : 1)}>
          다음
        </button>
      </div>
    </>
  );
}
export default App;
