# TABLE_DIFFOPCODE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum TABLE_DIFFOPCODE extends java.lang.Enum< TABLE_DIFFOPCODE >`

No class-level description documented.

## Constants

- `TABLE_DiffNumOpcodes`
- `TABLE_DiffOpcodeCellUpdate_DATETIME`
- `TABLE_DiffOpcodeCellUpdate_DOUBLE`
- `TABLE_DiffOpcodeCellUpdate_INT`
- `TABLE_DiffOpcodeCellUpdate_STRING`
- `TABLE_DiffOpcodeColUpdateFormat`
- `TABLE_DiffOpcodeDeleteCol`
- `TABLE_DiffOpcodeDeleteRow`
- `TABLE_DiffOpcodeInsertCol`
- `TABLE_DiffOpcodeInsertRow`
- `TABLE_DiffOpcodeNewImage`

## Constructors

None documented.

## Methods

### `values`

```java
public static TABLE_DIFFOPCODE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (TABLE_DIFFOPCODE c : TABLE_DIFFOPCODE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static TABLE_DIFFOPCODE valueOf(java.lang.String name)
```

Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters**
- name - the name of the enum constant to be returned.

**Returns:** the enum constant with the specified name

**Throws**
- java.lang.IllegalArgumentException - if this enum type has no constant with the specified name
- java.lang.NullPointerException - if the argument is null

### `toInt`

```java
public final int toInt()
```

No description documented.

### `jvsValue`

```java
@Deprecated public final int jvsValue()
```

Deprecated.

### `fromInt`

```java
public static TABLE_DIFFOPCODE fromInt(int id)
```

No description documented.

## Source examples

```java
for (TABLE_DIFFOPCODE c : TABLE_DIFFOPCODE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `TABLE_DIFFOPCODE.html`, `TABLE_DIFFOPCODE_1.html`
