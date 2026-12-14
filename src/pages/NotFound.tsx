import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useApp } from '../state'
export default function NotFound(){const {lang}=useApp();return <div className="section-wrap not-found"><span className="mono">ERROR / 404</span><h1>Page not found<span className="accent-dot">.</span></h1><p>{lang==='fr'?'Cette page n’existe pas ou a été déplacée.':'This page does not exist or has been moved.'}</p><Link className="button button-primary" to="/"><ArrowLeft size={16}/>{lang==='fr'?'Retour à l’accueil':'Back home'}</Link></div>}
