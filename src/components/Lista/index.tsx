import style from "./Lista.module.scss"
import Item from "./Item";

const Lista = () => {

    const tarefas = [
        { id: 1, tarefa: "React", tempo: "00:30:00" },
        { id: 2, tarefa: "JavaScript", tempo: "01:00:00" },
        { id: 3, tarefa: "TypeScript", tempo: "02:00:00" }
    ];

  return (
    <aside className={style.listaTarefas}>
      <h2>Estudos do dia</h2>
      <ul>
        {tarefas.map((item, index) => (
            <Item
              key={index}
              {...item}
            />
        ))}
      </ul>
    </aside>
  );
};

export default Lista;