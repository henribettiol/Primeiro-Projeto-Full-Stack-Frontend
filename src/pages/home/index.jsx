import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from '../../services/api.js'

import {
  ContainerInputs,
  Form,
  InputLabel,
  Input
} from "./styles.js";

import Button from "../../components/Button";
import TopBackgroundPage from "../../components/TopBackground/index.jsx";
import Container from "../../components/ContainerMain/index.jsx";
import { Title } from "../../components/Title/styles.js";

function Home() {
  const inputName = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()

  const navigate = useNavigate()

  async function registerNewUser() {
      const data = await api.post('/usuarios', {
        email: inputEmail.current.value,
        age: parseInt(inputAge.current.value),
        name: inputName.current.value
      })

      alert(`Usuário ${data.data.name} cadastrado com sucesso!`)
  }

  return (
    <Container>

      <TopBackgroundPage />
      <Form>
        <Title>Cadastrar Usuário</Title>

        <ContainerInputs>

            <div>
              <InputLabel>
                Nome<span> *</span>
              </InputLabel>
              <Input type="text" placeholder="Nome do usuário" ref={inputName }/>
            </div>

            <div>
              <InputLabel>
                Idade<span> *</span>
              </InputLabel>
              <Input type="number" placeholder="Idade so usuário" ref={inputAge}/>
            </div>

          </ContainerInputs>

          <div style={{ width: "100%"}}>
            <InputLabel>
              Email<span> *</span>
            </InputLabel>
            <Input type="email" placeholder="Email do usuário " ref={inputEmail}/>
          </div>


        <Button type="button" onClick={registerNewUser} theme="primary">Cadastrar Usuário</Button>
      </Form>

      <Button type="button" onClick={() => navigate('/lista-de-usuarios')}>Ver lista de Usuários</Button>
    </Container>
  );
}

export default Home;

/*
  Exportar "Padrão" -> Um componete só por página
  apenas Exportar -> Quantos componentes, dando o export no inicio dele, e importando entre chaves com o nome exato

*/
