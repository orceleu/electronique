const returnSubFormula = (pre: string, sub: string) => {
  return (
    <>
      <span className="italic">{pre}</span>
      <sub className="text-xs align-baseline">{sub}</sub>
    </>
  );
};
export { returnSubFormula };
