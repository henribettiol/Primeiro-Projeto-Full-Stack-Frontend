import Button from "../../components/Button";
import TopBackgroundPage from "../../components/TopBackground";
import Container from "../../components/ContainerMain/index.jsx";
import { Title } from "../../components/Title/styles.js";
import { ContainerUsers, CardUsers, TrashIcon, AvatarUser } from "./styles.js";

import Trash from "../../assets/trash.svg"

import api from "../../services/api.js";  

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ListUsers() {

  const navigate = useNavigate()

  const[users, setUsers] = useState([])

  useEffect(() => {
      async function GetUsersFromApi() {
          const { data } = await api.get("/usuarios")
          setUsers(data)
      }
      GetUsersFromApi()
  }, [])

  async function deleteUsers(id) {
    await api.delete(`usuarios/${id}`)

    const newUsers = users.filter( user => user.id !== id) 

    setUsers(newUsers)
  }

  return (
    <Container>
        <TopBackgroundPage></TopBackgroundPage>

          <Title >Listagem de usuários</Title>

        <ContainerUsers>
            {users.map( user => (
              <CardUsers key={user.id}>
                <AvatarUser src={`https://api.dicebear.com/9.x/adventurer/svg?seed=${user.id}`}/>
              <div>
                  <h3>{user.name}</h3>
                  <p>{user.email}</p>
              </div>
              <TrashIcon src={Trash} onClick={() => deleteUsers(user.id)}/>
              </CardUsers>
            ))}
          </ContainerUsers>
          <Button type="button" onClick={() => navigate("/")}>Voltar</Button>
    </Container>
  );
}

export default ListUsers;
