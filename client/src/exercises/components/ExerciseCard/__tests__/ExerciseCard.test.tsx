import {screen} from "@testing-library/react";
import {renderWithEssentialWrappers} from "@test/test.utils";
import {ExerciseCard} from "../ExerciseCard";
import {exerciseExample} from "../../../exercise.examples";

describe('ExerciseCard', () => {
    it('muestra nombre, acción, dos músculos con el resto resumido y el equipo', () => {
        const exercise = {
            ...exerciseExample,
            secondaryMuscles: [...exerciseExample.secondaryMuscles, {_id: 'x', name: 'Serrato'}],
        };
        renderWithEssentialWrappers(<ExerciseCard exercise={exercise}/>);

        expect(screen.getByRole('link', {name: 'Press de banca plano'})).toHaveAttribute('href', `/ejercicios/${exercise._id}`);
        expect(screen.getByText('Push')).toBeInTheDocument();
        expect(screen.getByText('Pectoral mayor')).toBeInTheDocument();
        expect(screen.getByText('Deltoides anterior')).toBeInTheDocument();
        expect(screen.getByText('+2')).toBeInTheDocument();
        expect(screen.getByText('Barra larga · Banco plano · Discos')).toBeInTheDocument();
    });

    it('sin equipo lo dice', () => {
        renderWithEssentialWrappers(<ExerciseCard exercise={{...exerciseExample, requiredEquipments: []}}/>);
        expect(screen.getByText('Sin equipo')).toBeInTheDocument();
    });
});
