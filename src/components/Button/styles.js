import styled from "styled-components";

export const Button = styled.button`
    padding: 18px 30px;
    border-radius: 32px;
    margin-top: 10px;
    border: ${ props => props.theme === "primary" ? "none" : "2px solid #199399"};
    background: ${ props => props.theme === "primary" ? "linear-gradient(to left, #793479, #199399)" : "transparent" };
    cursor: pointer;

    &:hover{
        opacity: 0.8;
        background: ${ props => props.theme === "primary" ? "linear-gradient(to left, #793479, #199399)" : "linear-gradient(to left, #793479, #199399)" };;
    }
    &:active{
        opacity: 0.5;
    }

`