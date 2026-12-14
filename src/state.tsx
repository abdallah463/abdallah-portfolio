import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Lang } from './data/content'
type State = {lang:Lang; setLang:(v:Lang)=>void; theme:'dark'|'light'; setTheme:(v:'dark'|'light')=>void}
const Context = createContext<State | null>(null)
export function AppProvider({children}:{children:ReactNode}) {
 const [lang,setLang] = useState<Lang>(() => (localStorage.getItem('akb-lang') as Lang) || 'fr')
 const [theme,setTheme] = useState<'dark'|'light'>(() => (localStorage.getItem('akb-theme') as 'dark'|'light') || 'dark')
 useEffect(()=>{localStorage.setItem('akb-lang',lang);document.documentElement.lang=lang},[lang])
 useEffect(()=>{localStorage.setItem('akb-theme',theme);document.documentElement.dataset.theme=theme},[theme])
 return <Context.Provider value={{lang,setLang,theme,setTheme}}>{children}</Context.Provider>
}
export function useApp(){const value=useContext(Context);if(!value)throw new Error('AppProvider missing');return value}
