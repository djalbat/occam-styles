"use strict";

import { signColour, nameColour, operatorColour, referenceColour } from "../../scheme/syntax/precedenceRelations"

const precedenceRelationsSyntaxStyle = `

  div.precedence-relations.lines > div.line > div.syntax > .sign { color: ${signColour}; }

  div.precedence-relations.lines > div.line > div.syntax > .name { color: ${nameColour}; }

  div.precedence-relations.lines > div.line > div.syntax > .operator { color: ${operatorColour}; }

  div.precedence-relations.lines > div.line > div.syntax > .reference { color: ${referenceColour}; }

`;

export default precedenceRelationsSyntaxStyle;
