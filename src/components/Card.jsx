import fotoPerfil from "../imgs/pperfil.png";

function Card() {

 
  const name = "Lucas Paquetá";
  const hobby = "Jogar futebol";
  const filme = "Varmengo";
  const curso = "Camisa 10 ruim";
  const cor = "Rubro Negro";

  return (
    <div className='div'>

      <h1>{name}</h1>

      <img
        src={fotoPerfil}
        alt="Foto do usuário"
        width="200"
      />

      <p>Hobby: {hobby}</p>
      <p>Filme: {filme}</p>
      <p>Curso: {curso}</p>
      <p>Cor favorita: {cor}</p>

      <button>Clique aqui</button>

    </div>
  );
}

export default Card;