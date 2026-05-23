import React, {useState} from 'react'
import { db } from '../../bd/db';
import CardComponent from '../Card/CardComponent';
import HeadersComponent from '../Header/HeaderComponent';
import FooterComponent from '../Footer/FooterComponent';
const productos =[]

    productos.push(...db);
console.log(productos);
export default function BodyComponents() {
  return (
    <>
<HeadersComponent/>

  <div className="container-xl mt-5">
        <div className="row mt-5">
        <CardComponent productos={db} />
</div>
 </div>
 <FooterComponent footer="Todos los derechos reservados - 2024" />
 </>
  )
}
