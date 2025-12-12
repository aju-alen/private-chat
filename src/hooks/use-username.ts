import {useState,useEffect} from 'react'
import { nanoid } from 'nanoid';
export const useUsername = () =>{
    const [username, setUserName] = useState("");
    const ANIMALS = ["wolf", "hawk", "panda", "boar"];
const STORAGE_KEY = "chat_username";

const generateUsername = () => {
  const word = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
  return `anonymous-${word}-${nanoid(5)}`;
}
    useEffect(() => {

        const main = () => {
          const stored = localStorage.getItem(STORAGE_KEY);
          if (stored) {
            setUserName(stored);
            return
          }
          const generated = generateUsername();
          localStorage.setItem(STORAGE_KEY, generated);
          setUserName(generated)
        }
    
        main()
      }, [])

      return {username}
}