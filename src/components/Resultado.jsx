import '../css/global.css'
import '../css/resultado.css'

const TabelaImc=(resultado) =>{
    if(resultado < 18){
        return(
            <>
            <td>Abaixo do Peso</td>
            <td>Abaixo de 18</td>
            </>
        );
    }else if(resultado > 18 && resultado <25){
        return(
            <>
            <td>Peso Normal</td>
            <td>18 a 24.9</td>
            </>
        );
    }else if(resultado >24 && resultado <30){
        return(
            <>
            <td>Sobre Peso</td>
            <td>25 a 29.9</td>
            </>
        );
    }else if(resultado >29 && resultado <35){
        return(
            <>
            <td>Obesidade Grau-1</td>
            <td>30 a 34.9</td>
            </>
        );
    }else{
        return(
            <>
            <td>Obesidade Mórbida</td>
            <td>Maior ou a 40</td>
            </>
        )
    }
}

//destruct - desestruturação- acessa os dados de outro componente
function Resultado({resultado}){
    return(
        <>
            <div className='tabela'>
                <h2>Seu IMC é de: <span className='imc-span'>{resultado}</span></h2>
            </div>

            <table className='tabela'>
                <thead className='tabelaHeader'>
                    <tr>
                        <th>Classificação</th>
                        <th>IMG</th>
                    </tr>
                </thead>
                <tbody className='tabelaBody'>
                    <tr>{TabelaImc(resultado)}</tr>
                </tbody>
            </table>

        </>
    )
}
export default Resultado