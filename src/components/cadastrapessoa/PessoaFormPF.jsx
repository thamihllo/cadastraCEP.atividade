import React, { useState, useEffect } from "react";
import { Form, Input, Button, DatePicker, message } from "antd";
import { ArrowUpOutlined } from "@ant-design/icons";
import "./pessoaform.css";
import EnderecoFormPF from "./EnderecoFormPF";
import TelefoneListPF from "./TelefoneListPF";

function PessoaFormPF() {
  
  const [form] = Form.useForm();
  const [mostrarTopo, setMostrarTopo] = useState(false);

  function onFinish(values) {
    console.log("📋 Dados submetidos:", values);
    message.success("Dados armazenados localmente (modo formulário).");
  }


  useEffect(function () {
    function verificarScroll() {
      if (window.scrollY > 200) {
        setMostrarTopo(true);
      } else {
        setMostrarTopo(false);
      }
    }
    window.addEventListener("scroll", verificarScroll);
    return () => window.removeEventListener("scroll", verificarScroll);
  }, []);

  function voltarAoTopo() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="main-scroll">
      <div className="form-container">
        {}
        <h2>Cadastro de Pessoa Física</h2>

        <Form layout="vertical" form={form} onFinish={onFinish}>
          
          {}

          <Form.Item
            label="Nome"
            name="nome"
            rules={[{ required: true, message: "Informe o nome!" }]}
          >
            <Input placeholder="Nome completo" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Informe o e-mail!" },
              { type: "email", message: "Formato de e-mail inválido!" },
            ]}
          >
            <Input placeholder="exemplo@email.com" />
          </Form.Item>

          <EnderecoFormPF form = {form} />
          <TelefoneListPF form = {form} />

          {}
          <Form.Item
            label="CPF"
            name="cpf"
            rules={[{ required: true, message: "Informe o CPF!" }]}
          >
            <Input placeholder="Somente números" maxLength={11} />
          </Form.Item>

          <Form.Item label="Data de Nascimento" name="dataNascimento">
            <DatePicker format="DD/MM/YYYY" style={{ width: "100%" }}placeholder="Selecione data de registro" />
          </Form.Item>

          <Form.Item label="Título Eleitoral - Número" name={["titulo", "numero"]}>
            <Input placeholder="Número do título" />
          </Form.Item>
          <Form.Item label="Zona" name={["titulo", "zona"]}>
            <Input placeholder="Zona eleitoral" />
          </Form.Item>
          <Form.Item label="Seção" name={["titulo", "secao"]}>
            <Input placeholder="Seção eleitoral" />
          </Form.Item>
          

          <Form.Item>
            <Button type="primary" htmlType="submit" onClick={onFinish} block>
              Salvar
            </Button>
          </Form.Item>
        </Form>
      </div>

      {}
      <button
        className={`scroll-top-button ${mostrarTopo ? "" : "hidden"}`}
        onClick={voltarAoTopo}
        title="Voltar ao topo"
      >
        <ArrowUpOutlined />
      </button>
    </div>
  );
}

export default PessoaFormPF;