# TABLE_EVENT_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum TABLE_EVENT_TYPE extends java.lang.Enum< TABLE_EVENT_TYPE >`

No class-level description documented.

## Constants

- `TableEventType_AdvisoryRowLimitChange`
- `TableEventType_CellChange`
- `TableEventType_ColCellChange`
- `TableEventType_ColChange`
- `TableEventType_ColDataChange`
- `TableEventType_ColsAdded`
- `TableEventType_ColsDeleted`
- `TableEventType_Illegal`
- `TableEventType_None`
- `TableEventType_RowChange`
- `TableEventType_RowDataChange`
- `TableEventType_RowMoved`
- `TableEventType_RowsAdded`
- `TableEventType_RowsDeleted`
- `TableEventType_TableChange`

## Constructors

None documented.

## Methods

### `values`

```java
public static TABLE_EVENT_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (TABLE_EVENT_TYPE c : TABLE_EVENT_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static TABLE_EVENT_TYPE valueOf(java.lang.String name)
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
public static TABLE_EVENT_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (TABLE_EVENT_TYPE c : TABLE_EVENT_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `TABLE_EVENT_TYPE.html`, `TABLE_EVENT_TYPE_1.html`
