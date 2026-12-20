import styled from "styled-components";

export const Button = styled.button`
  height: 35px;
  width: 100px;
  text-align: center;
  color: #f739c5;
  background-color: #00000000;
  border: none;
  border-radius: 5px;
  outline: none;
  cursor: pointer;
  text-shadow:
    0 0 6px #f739c5,
    0 0 14px #f739c5;
`;
export const GeneralButton = styled(Button)`
  color: black;
  width: 175px;
  border-radius: 5px;
  height: 40px;
  background-color: #f739c5;
`;
