import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Ardoise from './Ardoise.jsx'
import FiltrePiquant from "./FiltrePiquant.jsx";
import {burgers} from "../data/burgers.js";

describe('Ardoise', () => {
  it('affiche le stand par défaut quand la prop stand est absente', () => {
    render(<Ardoise nom="Le Gourmand" poids={300} />)
    expect(screen.getByText(/Camion en vadrouille/)).toBeInTheDocument()
  })
  it('affiche le stand fourni quand la prop stand est présente', () => {
    render(<Ardoise nom="Le Classique" stand="Parvis Nord" poids={220} />)
    expect(screen.getByText(/Parvis Nord/)).toBeInTheDocument()
    screen.debug();
  })
})

