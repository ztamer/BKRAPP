import { getCalculatorSelector } from '@/store/localStore/loanStore/selectors';
import { FactorType } from '@/store/localStore/loanStore/types';
import { useSelector } from 'react-redux';

const useCalculatorConfig = () => {
  const calculatorConfigSelector = useSelector(getCalculatorSelector);

  const formulasMapper = calculatorConfigSelector?.formulas?.reduce(
    (map: any, formula: any) => ({ ...map, [formula.name]: formula.value }),
    {},
  );

  const factorMapper = calculatorConfigSelector?.factors?.reduce(
    (map: any, factor) =>
      factor.type === FactorType.UniqueValueFactor
        ? { ...map, [factor.name]: factor?.value }
        : map,
    {},
  );

  const factorIntervalMapper = calculatorConfigSelector?.factors?.reduce(
    (map: any, factor: any) => ({ ...map, [factor.name]: factor }),
    {},
  );

  return {
    formulasMapper,
    factorMapper,
    factorIntervalMapper,
  };
};

export default useCalculatorConfig;
