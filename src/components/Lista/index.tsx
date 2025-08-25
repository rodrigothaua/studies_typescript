import React from "react";
import style from "./Lista.module.scss"

const Lista = () => {

    const tarefas = [
        { id: 1, tarefa: "React", tempo: "00:30:00" },
        { id: 2, tarefa: "JavaScript", tempo: "01:00:00" },
        { id: 3, tarefa: "TypeScript", tempo: "02:00:00" }
    ];

  return (
    <aside className={style.listaTarefas}>
      <h2>Lista de Tarefas</h2>
      <ul>
        {tarefas.map((item, index) => (
            <li key={index} className={style.item}>
                <h3>
                    {item.tarefa}
                </h3>
                <span>
                    {item.tempo}
                </span>
            </li>
        ))}
      </ul>
    </aside>
  );
};

export default Lista;