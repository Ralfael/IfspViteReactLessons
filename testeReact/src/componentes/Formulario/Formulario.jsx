import React from "react";
import './Formulario.css';
import CampoTexto from "../CampoTexto/CampoTexto";

const Formulario = () => {

    return (
        <section className="formulario">
            <form>
                <h2>Dados</h2>
                <CampoTexto label="Nome" placeholder="Digite o seu nome" />
                <CampoTexto label="Titulo" placeholder="Digite o seu titulo" />
                <CampoTexto label="Imagem" placeholder="Digite o link da imagem" />
            </form>
        </section>
    )
}

export default Formulario;