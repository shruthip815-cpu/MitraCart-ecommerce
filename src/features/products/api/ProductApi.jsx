import {db} from '../../../config/firebaseDB'
import {collection, doc, getDoc, getDocs} from 'firebase/firestore'

export const getAllProducts = async (search) => {
    try{
      const productsRef=collection(db,"products")
      const data= await getDocs(productsRef)
      const products=(data.docs.map((doc)=>({id: doc.id,...doc.data()})))
      const filteredProducts=search ? (products?.filter((val)=>val.title?.toLowerCase().includes(search?.toLowerCase()))):products
      return filteredProducts
    }catch(err){
      console.log(err)
    }
}


export const getOneProduct=async(productId)=>{
  try {
    const productRef=doc(db,"products",productId)
    const data=await getDoc(productRef)
    if (data.exists()) {
      return { id: data.id, ...data.data() };
    }

    return null;
  } catch (error) {
    console.log(error)
  }
}

// export const getProductsByCategory=async(category)=>{
//   try {
//     const productsRef=collection(db,"products")
//       const data= await getDocs(productsRef)
//       const filtered=(data.docs.filter((doc)=>(doc.data().category===category))).map((doc)=>({...doc.data()}))
//       return filtered
//   } catch (error) {
//     console.log(err)
//   }
// }