import { Produto as ProdutoType } from '../App'
import Produto from '../components/Produto'
import { useGetProdutosQuery } from '../services/api'

import * as S from './styles'

type Props = {
  produtos: ProdutoType[]
}

const ProdutosComponent = () => {
  const { data: produtos, isLoading, error } = useGetProdutosQuery()

  if (isLoading) {
    return <h2>Carregando produtos</h2>
  }

  if (error) {
    return <h2> erro ao carregar os produtos</h2>
  }

  return (
    <S.Produtos>
      {produtos?.map((produto) => (
        <Produto key={produto.id} produto={produto} />
      ))}
    </S.Produtos>
  )
}

export default ProdutosComponent
