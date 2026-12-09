"use strict";

import { nameColour, typeColour, precedenceColour, escapedBacktickColour } from "../../scheme/syntax/bnf"

const bnfSyntaxStyle = `

  div.bnf.lines > div.line > div.syntax > .name { color: ${nameColour}; }

  div.bnf.lines > div.line > div.syntax > .type { color: ${typeColour}; }

  div.bnf.lines > div.line > div.syntax > .precedence { color: ${precedenceColour}; }

  div.bnf.lines > div.line > div.syntax > .escaped-backtick { color: ${escapedBacktickColour}; }

`;

export default bnfSyntaxStyle;
