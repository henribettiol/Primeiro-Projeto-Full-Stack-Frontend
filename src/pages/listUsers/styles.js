import styled from "styled-components";

export const ContainerUsers = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 20px;

    @media (max-width: 768px) {
        grid-template-columns: 1fr;
    }

`

export const CardUsers = styled.div`
    background: linear-gradient(to right, #325c49, #107661d0);
    padding: 15px;
    display: flex;
    gap: 10px;
    border-radius: 10px;
    align-items: center;
    border: 3px solid #1efcd39f;
    justify-content: space-between;

`

export const TrashIcon = styled.img`
    width: 20px;
    cursor: pointer;

    &:hover{
        opacity: 0.8;
    }
`

export const AvatarUser = styled.img`
    width: 50px;
`