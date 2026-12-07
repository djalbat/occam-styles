"use strict";

import { signColour, nameColour, relationColour } from "../../scheme/syntax/precedenceRelations"

const precedenceRelationsSyntaxStyle = `

  div.precedence-relations.lines > div.line > div.syntax > .sign { color: ${signColour}; }

  div.precedence-relations.lines > div.line > div.syntax > .name { color: ${nameColour}; }

  div.precedence-relations.lines > div.line > div.syntax > .relation { color: ${relationColour}; }

`;

export default precedenceRelationsSyntaxStyle;
