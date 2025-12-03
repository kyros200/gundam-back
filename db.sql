create database najjar_gundam;

use najjar_gundam;

create table card (
	id varchar(50) not null,
	rarity varchar(255),
	name varchar(100),
	imageUrl varchar(255),
	level varchar(2),
	cost varchar(2),
	color varchar(20),
	cardType varchar(100),
	trait varchar(50),
	link varchar(100),
	ap varchar(5),
	hp varchar(5),
	effect varchar(500),
	primary key (id)
);

drop table card;

select * from card;

select count(*) from card;

--****--

create table user (
	id int AUTO_INCREMENT not null,
	user varchar(255),
	password varchar(100),
	tel varchar(255),
	active tinyint(1) default 0,
	createdDate DateTime default CURRENT_TIMESTAMP,
	primary key (id)
);

drop table user;

select * from user;

INSERT INTO user (user, password, tel)
VALUES ('najjar', 'senha200', '21988922932');

--****--

CREATE TABLE post (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_user int not null,
    id_card varchar(50) not null,
    id_seller int,
    qtd int,
    price decimal(4,2),
    description varchar(500),
	createdDate DateTime default CURRENT_TIMESTAMP,
    FOREIGN KEY (id_user) REFERENCES user(id),
    FOREIGN KEY (id_seller) REFERENCES user(id),
    FOREIGN KEY (id_card) REFERENCES card(id)
);

drop table post;

select * from post;

INSERT INTO post (id_user, id_card, qtd, price, description)
VALUES (1, 'GD02-001', 1, 30.00, 'quero 1x Psycho na amizade');