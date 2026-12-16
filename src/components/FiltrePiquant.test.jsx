import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import FiltrePiquant from './FiltrePiquant.jsx'
import { burgers } from '../data/burgers.js'

describe('FiltrePiquant', () => {
    it('fournit 2 burgers avec un seuil de 3', () => {
        render(<FiltrePiquant burgers={burgers} seuil={3} />)
        const items = screen.getAllByRole('listitem')

        expect(items).toHaveLength(2)
        expect(items[0]).toHaveTextContent('Le Gourmand')
        expect(items[1]).toHaveTextContent('Le Signature')
    })

    it('fournit uniquement Le Signature avec un seuil de 5', () => {
        render(<FiltrePiquant burgers={burgers} seuil={5} />)
        const items = screen.getAllByRole('listitem')

        expect(items).toHaveLength(1)
        expect(items[0]).toHaveTextContent('Le Signature')
    })

    it('fournit les 4 burgers avec un seuil de 0', () => {
        render(<FiltrePiquant burgers={burgers} seuil={0} />)
        expect(screen.getAllByRole('listitem')).toHaveLength(4)
    })

    it('affiche le message quand la liste est vide', () => {
        render(<FiltrePiquant burgers={[]} seuil={3} />)
        expect(screen.getByText('Aucun burger ne correspond')).toBeInTheDocument()
    })

    it('utilise un seuil de 3 par défaut', () => {
        render(<FiltrePiquant burgers={burgers} />)
        expect(screen.getAllByRole('listitem')).toHaveLength(2)
    })
})