/**
 * Symbolic / Numeric Arithmetic Step Verifier (AIX-09).
 * Verifies simple arithmetic equations (e.g., "3 * 5 + 5 = 20") safely WITHOUT eval().
 * Unparseable / symbolic expressions return `status: "UNVERIFIED"` so AI outputs honestly label them.
 */
function safeEvalArithmetic(expr: string): number | null {
  const clean = expr.replace(/\s+/g, "").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
  if (!/^[0-9+\-*/().]+$/.test(clean)) return null;
  try {
    // Shunting-yard / restricted recursive descent for +, -, *, /, parens
    let i = 0;
    const parseExpr = (): number => {
      let val = parseTerm();
      while (clean[i] === "+" || clean[i] === "-") {
        const op = clean[i++];
        const rhs = parseTerm();
        val = op === "+" ? val + rhs : val - rhs;
      }
      return val;
    };
    const parseTerm = (): number => {
      let val = parseFactor();
      while (clean[i] === "*" || clean[i] === "/") {
        const op = clean[i++];
        const rhs = parseFactor();
        if (op === "/" && rhs === 0) throw new Error("div0");
        val = op === "*" ? val * rhs : val / rhs;
      }
      return val;
    };
    const parseFactor = (): number => {
      if (clean[i] === "-") {
        i++;
        return -parseFactor();
      }
      if (clean[i] === "(") {
        i++;
        const v = parseExpr();
        if (clean[i] !== ")") throw new Error("paren");
        i++;
        return v;
      }
      const start = i;
      while (i < clean.length && /[0-9.]/.test(clean[i])) i++;
      if (start === i) throw new Error("num");
      return Number(clean.slice(start, i));
    };
    const result = parseExpr();
    if (i !== clean.length || !Number.isFinite(result)) return null;
    return result;
  } catch {
    return null;
  }
}

export function verifyMathStep(equation: string): {
  status: "VERIFIED_TRUE" | "VERIFIED_FALSE" | "UNVERIFIED";
  note: string;
} {
  const parts = equation.split("=");
  if (parts.length !== 2) {
    return { status: "UNVERIFIED", note: "Unverified — check with your mentor (not a simple equality)." };
  }
  const lhs = safeEvalArithmetic(parts[0]);
  const rhs = safeEvalArithmetic(parts[1]);
  if (lhs === null || rhs === null) {
    return { status: "UNVERIFIED", note: "Unverified — symbolic step requires SymPy or mentor review." };
  }
  if (Math.abs(lhs - rhs) < 1e-6) {
    return { status: "VERIFIED_TRUE", note: `Verified numerically: ${lhs} = ${rhs}.` };
  }
  return { status: "VERIFIED_FALSE", note: `Mismatch detected: LHS evaluates to ${lhs}, RHS evaluates to ${rhs}.` };
}
