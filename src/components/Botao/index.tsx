import React from "react";
import style from './Botao.module.scss'

const Botao = ({ children }: { children: React.ReactNode }) => {
  return (
    <button className={style.botao}>
      {children}
    </button>
  );
};

export default Botao;
