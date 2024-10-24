import { getCalculatorSelector } from '@/store/localStore/loanStore/selectors';
import { FactorType } from '@/store/localStore/loanStore/types';
import { useMemo } from 'react';
import { useSelector } from 'react-redux';

const useCalculatorConfig = () => {
  const calculatorConfigSelector = useSelector(getCalculatorSelector);

  const formulasMapper = useMemo(
    () =>
      calculatorConfigSelector?.formulas?.reduce(
        (map: any, formula: any) => ({ ...map, [formula.name]: formula.value }),
        {},
      ),
    [calculatorConfigSelector],
  );

  const factorMapper = useMemo(
    () =>
      calculatorConfigSelector?.factors?.reduce(
        (map: any, factor) =>
          factor.type === FactorType.UniqueValueFactor
            ? { ...map, [factor.name]: factor?.value }
            : map,
        {},
      ),
    [calculatorConfigSelector],
  );

  const factorIntervalMapper = useMemo(
    () =>
      calculatorConfigSelector?.factors?.reduce(
        (map: any, factor: any) => ({ ...map, [factor.name]: factor }),
        {},
      ),
    [calculatorConfigSelector],
  );

  return {
    formulasMapper,
    factorMapper,
    factorIntervalMapper,
  };
};

export default useCalculatorConfig;
