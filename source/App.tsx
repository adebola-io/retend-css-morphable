import { Cell } from 'retend';
import styles from './App.module.css';

const states = [
  'add',
  'asterisk',
  'x',
  'arrow',
  'hash',
  'lightning',
  'add-end',
] as const;
type MorphableState = (typeof states)[number];
interface MorphableProps {
  state: Cell<MorphableState>;
}

const Morphable = (props: MorphableProps) => {
  const { state } = props;

  return (
    <div data-state={state} class={styles.container}>
      <div class={[styles.stroke, styles.strokeOne]} />
      <div class={[styles.stroke, styles.strokeTwo]} />
      <div class={[styles.stroke, styles.strokeThree]} />
      <div class={[styles.stroke, styles.strokeFour]} />
    </div>
  );
};

const App = () => {
  const currentState = Cell.source(0);
  const state = Cell.derived(() => states[currentState.get()]);

  const goToNextState = () => {
    const nextState = (currentState.get() + 1) % states.length;
    currentState.set(nextState === 0 ? nextState + 1 : nextState);
  };

  return (
    <div class={styles.stage}>
      <Morphable state={state} />
      <button type="button" class={styles.button} onClick={goToNextState}>
        Next State
      </button>
    </div>
  );
};

export default App;
