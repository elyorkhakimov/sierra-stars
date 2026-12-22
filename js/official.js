/* Links to official sample questions on the Smarter Balanced website, by skill.
   The questions themselves are copyrighted, so they are opened on the official site and not copied here. */
(function (root) {
  'use strict';
  const ids = {
    mult: [183431, 938, 4758, 183210, 4766, 83034], word: [183222, 13436, 183405], pattern: [183246, 6620, 183533, 18918], nbt: [1418, 4810, 4814, 6263],
    frac: [183391, 415, 183212, 183497], time: [183643, 2964, 78590, 128429], data: [3037, 183268], area: [7898, 13982, 7802, 183441, 130689], shape: [90331, 183417], task: [183597, 36147, 183366, 183258],
    story: [182924, 182888, 182884, 46076, 28019], info: [63788, 183178, 46457, 63785, 183163], listen: [182849, 26897, 182862, 182831],
    vocab: [33477, 26419, 182820], grammar: [42497, 33451, 182827, 22879, 182822], edit: [182816, 22783, 182818, 182876, 29953, 45244, 88482, 30083]
  };
  root.SS.official = { ids, url: id => `https://sampleitems.smarterbalanced.org/Item/Details?bankKey=200&itemKey=${id}` };
})(typeof window !== 'undefined' ? window : globalThis);
