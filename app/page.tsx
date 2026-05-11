"use client"
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {

  const [products, setProducts] = useState([])
  const router = useRouter()

  useEffect(()=> {
    fetch("http://localhost:3000/products")
    .then(res => res.json())
    .then(setProducts)
  },[])

  return (
    <div>
      <h1>Produtos</h1>
      {products.map((p:any)=>(
        <div key={p.id}>
          <img src={p.imagem} alt="" />
          <h3>{p.descricao}</h3>
          <strong>R$ {p.preco}</strong>
        </div>
      ))}
    </div>
  );
}
