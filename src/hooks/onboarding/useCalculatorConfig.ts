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

  // This section is used for the factors and calculator configuration

  const extractFactor = (
    factorName: string,
  ): { startValue: string; endValue: string } | string | 0 | undefined => {
    const factor = calculatorConfigSelector?.factors?.find(
      factorItem => factorItem?.name === factorName,
    );

    if (!factor) {
      return undefined;
    }
    if (factor?.type === FactorType.IntervalFactor) {
      const { startValue, endValue } = factor;
      return { startValue, endValue };
    }
    if (factor?.type === FactorType.UniqueValueFactor) {
      return factor?.value;
    }
    return undefined;
  };

  const feesPercentage = extractFactor?.('FEES_PERCENTAGE') ?? 0;

  // end of factors and calculator configuration

  return {
    formulasMapper,
    factorMapper,
    factorIntervalMapper,
    feesPercentage,
  };
};

export default useCalculatorConfig;
