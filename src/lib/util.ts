export function getKeyByValue(value: any, object: object) {
  return Object.keys(object).find(
    (key) => object[key as keyof typeof object] === value,
  );
}

export function separateByCamelCase(str: string) {
  return str.replace(/([a-z])([A-Z])/g, "$1 $2");
}

export function pseudoEnumName(value: any, object: object) {
  const enumName = getKeyByValue(value, object);
  return separateByCamelCase(enumName!);
}

export function dayOf(date: Date) {
  date.setMilliseconds(0);
  date.setSeconds(0);
  date.setMinutes(0);
  date.setHours(0);
  return date;
}

export function toTitleCase(str: string) {
  return str.replace(
    /\w\S*/g,
    (text) => text.charAt(0).toUpperCase() + text.substring(1).toLowerCase(),
  );
}

export function crackPartPrefix(partNumber: number) {
  const pid = partNumber & 0b0000111111111111;
  const subsystem = (partNumber & 0b1111000000000000) >> 12;
  return [subsystem, pid];
}

export function fusePartPrefix(subsystem: number, pid: number) {
  let partNumber = pid;
  partNumber |= subsystem << 12;
  console.log(partNumber);

  return partNumber;
}
