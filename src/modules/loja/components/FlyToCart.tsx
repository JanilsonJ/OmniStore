import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { StyleSheet, View, ViewInstance } from 'react-native';
import { useReducedMotion } from '@omnistore/ui';
import { Flight, FlyingThumbnail, Point } from './FlyingThumbnail';

type CartTarget = {
  view: { current: ViewInstance | null };
  onArrive: () => void;
};

type FlyToCart = {
  registerTarget: (target: CartTarget) => () => void;
  /** Leva a miniatura de `source` até o botão do carrinho à vista. */
  fly: (source: ViewInstance | null, imageUri: string) => void;
};

const FlyToCartContext = createContext<FlyToCart>({
  registerTarget: () => () => {},
  fly: () => {},
});

function centerIn(
  view: ViewInstance,
  origin: Point,
  done: (center: Point) => void,
) {
  view.measureInWindow((x, y, width, height) => {
    done({ x: x + width / 2 - origin.x, y: y + height / 2 - origin.y });
  });
}

/**
 * Camada acima de toda a navegação da Loja, inclusive do cabeçalho, onde a
 * miniatura voa. Fica no remote: o host não participa.
 */
export function FlyToCartProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const layer = useRef<ViewInstance>(null);
  const targets = useRef<CartTarget[]>([]);
  const nextId = useRef(0);
  const [flights, setFlights] = useState<Flight[]>([]);

  const registerTarget = useCallback((target: CartTarget) => {
    targets.current.push(target);
    return () => {
      targets.current = targets.current.filter(other => other !== target);
    };
  }, []);

  const fly = useCallback(
    (source: ViewInstance | null, imageUri: string) => {
      // O botão registrado por último é o da tela de cima.
      const target = targets.current[targets.current.length - 1];
      const destination = target?.view.current;
      if (reduced || !source || !destination) return;

      layer.current?.measureInWindow((x, y) => {
        const origin = { x, y };
        centerIn(source, origin, from => {
          centerIn(destination, origin, to => {
            nextId.current += 1;
            const flight = {
              id: nextId.current,
              imageUri,
              from,
              to,
              onArrive: target.onArrive,
            };
            setFlights(current => [...current, flight]);
          });
        });
      });
    },
    [reduced],
  );

  const land = useCallback((flight: Flight) => {
    setFlights(current => current.filter(other => other.id !== flight.id));
    flight.onArrive();
  }, []);

  const value = useMemo(() => ({ registerTarget, fly }), [registerTarget, fly]);

  return (
    <FlyToCartContext.Provider value={value}>
      <View ref={layer} collapsable={false} style={styles.layer}>
        {children}
        {flights.map(flight => (
          <FlyingThumbnail key={flight.id} flight={flight} onLand={land} />
        ))}
      </View>
    </FlyToCartContext.Provider>
  );
}

export const useFlyToCart = () => useContext(FlyToCartContext).fly;

/**
 * Para o botão do carrinho: ponha `view` numa View com `collapsable={false}`.
 * `arrivals` cresce a cada miniatura que chega.
 */
export function useCartTarget() {
  const { registerTarget } = useContext(FlyToCartContext);
  const view = useRef<ViewInstance>(null);
  const [arrivals, setArrivals] = useState(0);

  useEffect(
    () =>
      registerTarget({
        view,
        onArrive: () => setArrivals(count => count + 1),
      }),
    [registerTarget],
  );

  return { view, arrivals };
}

const styles = StyleSheet.create({
  layer: { flex: 1 },
});
