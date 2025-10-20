import React, { useState, useEffect } from "react";
import { Form, Input, Button, DatePicker, Row, Col, message } from "antd";
import { ArrowUpOutlined } from "@ant-design/icons";
import EnderecoFormPJ from "./EnderecoFormPJ";
import TelefoneListPJ from "./TelefoneListPJ";
import "./pessoaformPJ.css";

function PessoaFormPJ() {

    const [form] = Form.useForm();
    const [mostrarTopo, setMostrarTopo] = useState(false);

    function onFinish(values) {
      
        const finalValues = { ...values, tipo: 'PJ' };
        console.log("📋 Dados submetidos:", finalValues);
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
                <h2>Cadastro de Pessoa Jurídica</h2>

                <Form layout="vertical" form={form} onFinish={onFinish}>
                    
                    {}

                    <Form.Item
                        label="Razão Social" 
                        name="nome"
                        rules={[{ required: true, message: "Informe a razão social!" }]}
                    >
                        <Input placeholder="Razão social ou nome fantasia" />
                    </Form.Item>

                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[
                            { required: true, message: "Informe o e-mail!" },
                            { type: "email", message: "Formato de e-mail inválido!" },
                        ]}
                    >
                        <Input placeholder="exemplo@empresa.com" />
                    </Form.Item>

                    <EnderecoFormPJ form = {form} />
                    <TelefoneListPJ form={form} />

                    {}
                    <Form.Item
                        label="CNPJ"
                        name="cnpj"
                        rules={[{ required: true, message: "Informe o CNPJ!" }]}
                    >
                        <Input placeholder="00.000.000/0000-00" />
                    </Form.Item>
                    
                    <Form.Item label="Inscrição Estadual" name={["ie", "numero"]}>
                        <Input placeholder="Número da IE" />
                    </Form.Item>
                    
                    <Form.Item label="Estado (UF) da IE" name={["ie", "estado"]}>
                        <Input placeholder="UF" maxLength={2} />
                    </Form.Item>
                    
                    <Form.Item label="Data de Registro" name={["ie", "dataRegistro"]}>
                        <DatePicker format="DD/MM/YYYY" style={{ width: "100%" }}placeholder="Selecione data de registro" />
                    </Form.Item>
                    {}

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

export default PessoaFormPJ;