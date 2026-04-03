import styled from 'styled-components'

export const Form = styled.form`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 30px;
    max-width: 500px;
    padding: 50px;


`

export const ContainerInputs = styled.div`

    display: flex;
    gap: 20px;

`

export const InputLabel = styled.label`
    color: #ffffff;
    font-size: 12px;

    span {
        color: #ef4f45;
    }

`

export const Input = styled.input`

    border-radius: 10px;
    border: 1px solid #065c23;
    background-color: #493793;
    padding: 12px 20px;
    outline: none;
    width: 100%;
`


